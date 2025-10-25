import {useForm, Create} from "@refinedev/antd";
import {Form, Input} from "antd";


export const  BlogPostCreate = () => {
    const {saveButtonProps, formProps} = useForm ({})

    return(
        <Create saveButtonProps = {saveButtonProps}>
            <Form {...formProps} layout="vertical">
                <Form.Item
                    label ="name"
                    name={["name"]}
                    rules = {[{
                        required:true
                    }]}
                >
                    <Input/>
                </Form.Item>
            </Form>
        </Create>
    )
}