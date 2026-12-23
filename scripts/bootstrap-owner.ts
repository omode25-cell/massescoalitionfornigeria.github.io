import {getPayload} from 'payload'
import config from '../payload.config'

const email=process.env.OWNER_EMAIL
const password=process.env.OWNER_PASSWORD
const production=process.env.NODE_ENV==='production'

if(!email||!password){
  if(production) throw new Error('OWNER_EMAIL and OWNER_PASSWORD are required. Refusing to start without a provisioned owner account.')
  console.warn('Owner bootstrap skipped: set OWNER_EMAIL and OWNER_PASSWORD to provision the first owner.')
  process.exit(0)
}

const payload=await getPayload({config})
const existing=await payload.find({collection:'users',where:{email:{equals:email}},limit:1,overrideAccess:true})
if(existing.docs.length){
  if((existing.docs[0] as any).role!=='owner') throw new Error('OWNER_EMAIL already belongs to a non-owner account. Refusing to change privileges automatically.')
  console.log('Owner account already provisioned.')
}else{
  const users=await payload.find({collection:'users',limit:1,overrideAccess:true})
  if(users.totalDocs>0) throw new Error('Users already exist but OWNER_EMAIL is not an owner. Provision an owner manually before startup.')
  await payload.create({collection:'users',overrideAccess:true,data:{email,password,role:'owner',displayName:'Publisher / Super Administrator'}})
  console.log('Initial owner account provisioned.')
}
