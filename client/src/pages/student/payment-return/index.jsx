import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Captureandfinalizepaymentservice } from "@/services";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function PayPalPaymentReturn() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  console.log(params);
  
//  const paymentId =  params.get("paymentId")
//  const payerId = params.get("PayerID")
//  useEffect(()=>{
// if(paymentId&&payerId){
//    async function capturePayment(){
//         const currentOderID = JSON.parse(sessionStorage.getItem('currentOderId'))
//         const response = await Captureandfinalizepaymentservice(
//             paymentId ,
//             payerId,
//             oderId
//         )
//         if(response?.success) {
//             sessionStorage.removeItem('currentOderId');
//             window.location.href = '/student-courses'
//         }
//       }   
//       capturePayment()     
//     }

// },[payerId,paymentId])
//   console.log("Payment return params:", Object.fromEntries(params.entries()));

  return (
    <Card className="p-4 shadow-lg">
      <CardHeader>
        <CardTitle>Processing Payment... Please wait</CardTitle>
      </CardHeader>
    </Card>
  );
}

export default PayPalPaymentReturn;
