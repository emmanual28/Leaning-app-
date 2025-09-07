
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";

function FormControl({formcontrol = [], formDate, setFormData}){

    function rendercomponentByType(getControlItem){
        let element = null 
        const currentControlItemValue = formDate[getControlItem.name] || ''
      switch (getControlItem.componentType) {
        case 'input':
            element =( <Input
             id={getControlItem.name}
             name = {getControlItem.name}
             placeholder = {getControlItem.placeholder}
             type={getControlItem.type}
            value = {currentControlItemValue}
            onChange = {(event) => setFormData({
                ...formDate,
                [getControlItem.name] : event.target.value
            })}
            
            /> )
            break;
            case 'select':
                element =<Select
                onValueChange ={(value)=> setFormData({
                    ...formDate,
                    [getControlItem.name] : value 
                 })}
                value={currentControlItemValue}
                
                >
                   <SelectTrigger>
                        <SelectValue placeholder={getControlItem.label}/>
                        </SelectTrigger>
                        <SelectContent>
              {getControlItem.options && getControlItem.options.length > 0
                ? getControlItem.options.map((optionItem) => (
                    <SelectItem key={optionItem.id} value={optionItem.id}>
                      {optionItem.label}
                    </SelectItem>
                  ))
                : null}
            </SelectContent>
                </Select>
                
                break;


                case 'textarea':
                element =<Textarea
                id={getControlItem.name}
                name = {getControlItem.name}
                placeholder = {getControlItem.placeholder}
                value = {currentControlItemValue}
                onChange = {(event) => setFormData({
                ...formDate,
                [getControlItem.name] : event.target.value
            })}
                />
                
                break;
                
                
        default:
            element =<Input
             id={getControlItem.name}
             name = {getControlItem.name}
             placeholder = {getControlItem.placeholder}
             value = {currentControlItemValue}
             onchnage = {(event) => setFormData({
                 ...formDate,
                 [getControlItem.name] : event.target.value
             })}
            
            
            />
            break;
      }
      return element;
    }
    
        return ( 
            <div className="flex flex-col gap-3">
              {/* Changed {} to () for auto-return */}
              {formcontrol.map(controleItem => (
                <div key={controleItem.name}>
                  <Label htmlFor={controleItem.name}>{controleItem.label}</Label>
                  {rendercomponentByType(controleItem)}
                </div>
              ))}
            </div>
          );
      }
export default FormControl