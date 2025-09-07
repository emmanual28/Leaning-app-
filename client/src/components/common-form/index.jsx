import { Button } from "../ui/button"
import FormControl from "./form-control"

function CommonForm({handleSubmit,buttontext,formcontrol = [], formDate, setFormData,isButtonDisabled = false}){
    return (
      <form onSubmit={handleSubmit}>
        
      {/* render all the form control here  */}
      <FormControl  formcontrol={formcontrol} formDate={formDate} setFormData={setFormData}/>
      <Button disabled={isButtonDisabled} type = 'submit' className='mt-5 w-full'>{buttontext || "submit " }</Button>
  
      </form>
  
    )
  
  
  
  }
  export default CommonForm