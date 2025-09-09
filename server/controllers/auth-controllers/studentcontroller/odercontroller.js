

const paypal = require('../../../helpers/paypal')
const Oder = require('../../../models/oder')
const studentCourses = require('../../../models/Studentcourse')
const Course = require('../../../models/course')
const Studentcourse = require('../../../models/Studentcourse')
const createOder = async(req,res)=>{
 try {
    const {
        userId,
        userName, 
        userEmail,
        oderStatus,
        paymentMethod,
        paymentStatus,
        oderDate,
        paymentId,
        PayerID,
        instructorId,
        instructoName,
        courseImage,
        courseTitle,
        courseId,
        CoursePricing
        } = req.body
        const create_payment_json={
            intent: 'sale',
            payer : {
                payment_method : 'paypal'
            },
            redirect_urls : {
                return_url : `${process.env.CLIENT_URL}/payment-return`,
                cancel_url :  `${process.env.CLIENT_URL}/payment-cancel`,
            },
            transactions: [
                {
                    item_list : {
                        items : [
                            {
                                name : courseTitle,
                                sku : courseId,
                                price : CoursePricing,
                                currency : 'EUR',
                                quantity : 1
                            }
                        ]
                    },
                    amount : {
                        currency : "EUR",
                        total : CoursePricing.toFixed(2)

                    },
                    description : courseTitle
                }
            ]
        }
        paypal.payment.create(create_payment_json ,async(error,paymentInfo)=>{
            if(error) {
                console.log(error);
            return res.status(500).json({
                success :  false ,
                message : 'Error while Creating paypal payment '
            })
        } else {
            const NewlyCreatedCourseOder = new Oder({
        userId,
        userName,
        userEmail,
        oderStatus,
        paymentMethod,
        paymentStatus,
        oderDate,
        paymentId,
        PayerID,
        instructorId,
        instructoName,
        courseImage,
        courseTitle,
        courseId,
        CoursePricing
            })
            await NewlyCreatedCourseOder.save()
            const approvelUrl = paymentInfo.links.find(link=> link.rel == 'approval_url').href
            res.status(201).json({
                success : true,
                data :({
                   approvelUrl,
                   oderId :  NewlyCreatedCourseOder._id
                })
            })
        }
                
        })
 } catch (error) {
    console.log(error);
    res.status(500).json({
        success : false,
        message : 'some errro occured '

    })
    
 }
}
const capturePaymentandFinalizeOder = async(req,res)=>{
try {
    const {paymentId,PayerID,oderId} =  req.body;
    let oder = await Oder.findById(oderId)
    if(!oder){
        return  res.status(404).json({
            success : false ,
            message :  'Oder cannot be Found '
            })
    }
    oder.paymentStatus = 'Paid'
    oder.oderStatus = 'Confirmed'
    oder.paymentId = paymentId ,
    oder.payerId = PayerID,
    await oder.save();
    // now we need to Upadte the student course Model 
    const studentCourses = await Studentcourse.findOne({
        userId : oder.userId

    })
    if(studentCourses){
       studentCourses.courses.push({
        courseId : oder.courseId,
        title :   oder.courseTitle,
        instructorId  : oder.instructorId,
        instructoName : oder.instructoName,
        dateOfPurchase : oder.oderDate,
        courseImage    : oder.courseImage,
       }) 
       await studentCourses.save()
    } else {
        const newStudentCourse = new Studentcourse({
            userId : oder.userId,
            courses :[
                {
                    courseId : oder.courseId,
                    title : oder.courseTitle,
                    instructorId  : oder.instructorId,
                    instructoName : oder.instructoName,
                    dateOfPurchase : oder.oderDate,
                    courseImage     : oder.courseImage,
                  

                }
            ]
        })
        await newStudentCourse.save()
    }
     //update the course schema students 
     await  Course.findByIdAndUpdate(oder.courseId, {
         $addToSet : {
                students : {
                studentId :    oder.userId,
                studentName:   oder.userName,
                studentEmail:  oder.userEmail,
                paidAmount :   oder.CoursePricing
            }  
        } 
    }) 
    res.status(200).json({
        success : true,
        Message   : "Oder confirmed " , 
        data  : oder,
    })

 } catch (error) { 
    console.log(error); 
    res.status(500).json({ 
        success : false, 
        message : 'some error  occured '  
        
    }) 
    
 }
}
  module.exports ={createOder,capturePaymentandFinalizeOder}