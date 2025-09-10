
"use client"
import Link from "next/link";
import React, { useState } from "react";
import { Layout, Input, Button, Form, Select, DatePicker, Radio, message, Divider } from "antd";
import "./styles/global.css";


const { Header } = Layout


export default function home() {


  const onFinish = (value) => {
    console.log("Register Form:", value)
    message.success("Form submitted successfully!!!")
  }


  const [search, setSearch] = useState("")


  const handleSearch = () => {
    alert(search)
  }
  return (
    <div>
      <Layout>
        <Header className="layoutt">
          <h1 className="abby">AbbyRath</h1>

          <div className="HM">
            <Link href="/">Home</Link>

          </div>

          <div className="DivInput">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="inputt"
              placeholder="Type a text"

            />
            <Button onClick={handleSearch}>Enter</Button>
          </div>
        </Header>

      </Layout>


      <div style={{ display: "flex", justifyContent: "center", fontSize: "50px", fontWeight: "500" }}>
        <p>MY FORM INPUT</p>
      </div>
      <Divider />

      <Form
        layout="main"
        onFinish={onFinish}
      >

        <div style={{ marginLeft: "300px",border:"solid black 2px",position:"absolute",padding:"10px",
          borderRadius:"10px"
         }}>

          <div style={{display:"flex",justifyContent:"center", fontSize: "30px", fontWeight: "500" }}>
            <p>STUDENT REGISTRATION</p>
          </div>
          <Divider/>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please write your username" }]}
          >
            <Input placeholder="Username" value="username" style={{ width: "200px" }} />

          </Form.Item>


          <Form.Item
          label = "Gmail"
          name="gmail"
          rules={[{required: true, message: "Please enter your email"}]}
          >
            <Input type="gmail" value="gmail" placeholder="Type your email" style={{width:"250px"}} />

          </Form.Item>


          <Form.Item
          label= "Date of Birth"
          name= "birthday"
          rules={[{required: true, message: "Please type your birth"}]}
          >

            <DatePicker value="date"/>

          </Form.Item>


          <Form.Item
          label="Gender"
          name="gender"
          >
            <Radio.Group>
              <Radio value= "Male">Male</Radio>
              <Radio value="Female">Female</Radio>
            </Radio.Group>

          </Form.Item>


          <Form.Item label="Grade" name="grade">

            <Select style={{ width: "100px" }}>
              <Select.Option value="X">X</Select.Option>
              <Select.Option value="XI">XI</Select.Option>
              <Select.Option value="XII">XII</Select.Option>

            </Select>
          </Form.Item>



          <Form.Item label="Extracurricular Activity " name="extracurricular activity ">

            <Select style={{ width: "200px" }}>
              <Select.Option value="Basketball">Basketball</Select.Option>
              <Select.Option value="Futsal">Futsal</Select.Option>
              <Select.Option value="Music">Music</Select.Option>
              <Select.Option value="Flag Raising Team">Flag Raising Team</Select.Option>

            </Select>
          </Form.Item>


          <Form.Item label="Reason for Joining" name="reason for joining"
          rules={[{required: true, message:"Please write your reason"}]}
          >


            <Input.TextArea rows={5} style={{ width: "500px" }}>

            </Input.TextArea >


          </Form.Item>


          <Form.Item>
            <Button style={{ width: "100px" }} type="primary" htmlType="submit" block>Register</Button>
          </Form.Item>


        </div>

      </Form>


    </div>
  )
}