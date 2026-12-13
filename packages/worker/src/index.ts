import { createRemoteJWKSet, jwtVerify } from "jose";

const url = new URL('https://pysrykxhakjlaiypdnbq.supabase.co/auth/v1/.well-known/jwks.json')
const JWKS = createRemoteJWKSet(url)

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
      const allowedOrigins = [
        "https://sa-config.onrender.com",
        "http://localhost:5174"
      ]

      const origin = request.headers.get("Origin")
      console.log("ORIGIN:", origin)

      const corsHeaders = {
        "Access-Control-Allow-Origin": allowedOrigins.includes(origin ?? "")
          ? origin!
          : "",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Authorization, Content-Type",
      };
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: corsHeaders,
      });
    }
    // Check auth headers
   const headers = request.headers
   const authHeader = headers.get("authorization")
   if(!authHeader){
    console.log("Missing AUTHORIZATION header")
    return new Response("Unauthorized",{
      ...corsHeaders,
      status:401
    })
   }
   const [ scheme, token ] = authHeader.split(" ")
    if(scheme != "Bearer"){
    return new Response("Unauthorized",{
      status:401,
      headers:{
        ...corsHeaders,
        "Content-Type":"application/json",
        "WWW-Authenticate":"Bearer"
      }
    })
   }
   // Validate auth token
   try {
    const {payload} = await jwtVerify(token, JWKS, {
      issuer: "https://pysrykxhakjlaiypdnbq.supabase.co/auth/v1",
      audience: 'authenticated',
    })
    // console.log("Payload:")
    // console.log(payload)
  } catch (error) {
    console.log("Error verifying token:")
    console.log(error)
    return new Response("Unauthorized",{
      ...corsHeaders,
      status:401
    })
   }
   const url = new URL(request.url)
   const { pathname } = url
    // Extract bucket KEY
    const storageKey = pathname.slice(1).replace("products/","")
    console.log("STORAGE KEY:")
    console.log(storageKey)

    const asset = await env.ASSETS.get(storageKey)
    if(!asset){
      return new Response("Not Found",{
        ...corsHeaders,
        status:404
      })
    }
    if(storageKey.startsWith('renderings')){
      return new Response(asset.body,{
        headers:{
          ...corsHeaders,
          "Content-Type":"image/avif",
          "Cache-Control":"private, max-age=60, immutable"
        }
      });
    }
    return new Response(asset.body,{
      headers:{
        ...corsHeaders,
        "Content-Type":"model/gltf-binary",
        "Cache-Control":"private, max-age=60, immutable"
      }
    });
  },
};

