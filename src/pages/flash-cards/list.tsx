import {
  DeleteButton,
  EditButton,
  List,
  ShowButton,
  useTable,} from "@refinedev/antd";
import type { BaseRecord } from "@refinedev/core";
import { Space, Table } from "antd";


export const CategoryList = () =>{
    const {tableProps} = useTable({
        syncWithLocation:true
    })

    return(
        <List>
            <Table>
                <Table.Column dataIndex="id" title={"ID"}/>
                <Table.Column dataIndex="name" title={"name"}/>
                <Table.Column dataIndex="description" title={"description"}/>
                <Table.Column dataIndex="translation" title={"translation"}/>
                <Table.Column dataIndex="actions" title={"actions"}
                   
                   render={(_, record: BaseRecord) =>(
                        <Space>
                            <EditButton hideText size ="small" recordItemId={record.id}/>
                            <ShowButton hideText size = "small" recordItemId={record.id}/>
                            <DeleteButton hideText size = "small" recordItemId={record.id}/>
                        </Space>

                   )}
                />
            </Table>
        </List>
    )
} 