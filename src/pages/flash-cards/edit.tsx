import {Edit, useForm} from "@refinedev/antd"
import {Input, Form} from "antd"

export const EditFlashCard = () =>{
    const {saveButtonProps, formProps} = useForm({})
    return(
        <Edit saveButtonProps = {saveButtonProps}>
            <Form {...formProps} layout="vertical">
                <Form.Item
                    label ="name" 
                    name = "name"
                    rules ={[{required: true}]}
                >
                <Input/>                        
                </Form.Item>
                
                <Form.Item
                    label = "description"
                    name = "description"
                    rules = {[{required:true}]}
                >
                <Input/>
                </Form.Item>

                <Form.Item
                    label = "translation"
                    name = "translation"
                    rules = {[{required:true}]}
                >
                <Input/>
                </Form.Item>

            </Form>
        </Edit>
    )

    
}