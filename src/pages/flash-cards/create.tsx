import {useForm, Create} from "@refinedev/antd";
import {Form, Input} from "antd"

export const CreateFlashCard = () => {
    const {saveButtonProps, formProps} = useForm ({})   
    
    return(
        <Create saveButtonProps = {saveButtonProps}>
            <Form {...formProps} layout = "vertical">
                <Form.Item
                    label ="name"
                    name ="name"
                    rules = {[{
                        required: true
                    }]}
                >
                    <Input/>
                </Form.Item>

                <Form.Item
                    label ="description"
                    name ="description"
                    rules = {[{
                        required: true
                    }]}
                >
                    <Input/>
                </Form.Item>

                <Form.Item
                    label ="translation"
                    name ="translation"
                    rules = {[{
                        required: true
                    }]}
                >
                    <Input/>
                </Form.Item>
            </Form>
        </Create>
       )
 

       
}
