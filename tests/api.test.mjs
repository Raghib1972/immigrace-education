import crypto from "node:crypto";
import { PRICES } from "../shared/plans.js";
import create from "../api/create-order.js";
import verify from "../api/verify-payment.js";
const mk=()=>{const r={code:0,body:null,status(c){r.code=c;return r},json(b){r.body=b;return r}};return r;};
let pass=0,fail=0; const t=(n,ok)=>{ok?pass++:fail++; console.log((ok?"PASS ":"FAIL ")+n);};
const SECRET="test_secret"; PRICES["ielts-live"]=15000;
let sentToRazorpay=null;
globalThis.fetch=async(url,opts)=>{ if(opts?.method==="POST"){ sentToRazorpay=JSON.parse(opts.body); return {ok:true,json:async()=>({id:"order_X",amount:sentToRazorpay.amount,currency:"INR"})}; }
  return {ok:true,json:async()=>({id:"order_X",amount:fetch.orderAmount,notes:{planId:fetch.orderPlan}})}; };
// --- create-order
let r=mk(); await create({method:"GET"},r); t("create: GET -> 405",r.code===405);
delete process.env.RAZORPAY_KEY_ID; r=mk(); await create({method:"POST",body:{planId:"ielts-live"}},r); t("create: not configured -> 503",r.code===503);
process.env.RAZORPAY_KEY_ID="rzp_test_id"; process.env.RAZORPAY_KEY_SECRET=SECRET;
r=mk(); await create({method:"POST",body:{planId:"nope"}},r); t("create: unknown plan -> 400",r.code===400);
r=mk(); await create({method:"POST",body:{planId:"ielts-live",amount:1,price:1,customer:{name:"A"}}},r);
t("create: ok 200 + server price (1500000 paise), client amount ignored",r.code===200&&sentToRazorpay.amount===1500000&&r.body.orderId==="order_X");
t("create: secret never returned to browser",!JSON.stringify(r.body).includes(SECRET));
// --- verify
const sig=(o,p,s=SECRET)=>crypto.createHmac("sha256",s).update(`${o}|${p}`).digest("hex");
fetch.orderAmount=1500000; fetch.orderPlan="ielts-live";
r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",signature:sig("order_X","pay_1"),planId:"ielts-live"}},r); t("verify: valid signature -> verified",r.code===200&&r.body.verified===true);
r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",signature:sig("order_X","pay_1","wrong"),planId:"ielts-live"}},r); t("verify: forged signature -> rejected",r.code===400&&!r.body.verified);
r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",signature:"short",planId:"ielts-live"}},r); t("verify: malformed signature -> rejected (no crash)",r.code===400);
r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",planId:"ielts-live"}},r); t("verify: missing signature -> 400",r.code===400);
fetch.orderAmount=100; r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",signature:sig("order_X","pay_1"),planId:"ielts-live"}},r); t("verify: valid sig but underpaid order (Rs1) -> rejected",r.code===400&&!r.body.verified);
fetch.orderAmount=1500000; fetch.orderPlan="other"; r=mk(); await verify({method:"POST",body:{orderId:"order_X",paymentId:"pay_1",signature:sig("order_X","pay_1"),planId:"ielts-live"}},r); t("verify: order bought for a different plan -> rejected",r.code===400);
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail?1:0);
