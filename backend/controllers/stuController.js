const stuModel= require("../models/stuModel")

const stuSave= async(req,res)=>{
    const {rollno,name,city,fees} =req.body
    const Student = await stuModel.create({
        rollno:rollno,
        name:name,
        city:city,
        fees:fees
    })
    res.send("data save!!!")
}
const stuDisplay=async(req,res)=>{
    const Student= await stuModel.find();
    res.send(Student)
}

const dataDelete= async(req,res)=>{
    const{id}=req.params;
    await stuModel.findByIdAndDelete(id);
    res.send("record Successfully Deleted!!!")
}

module.exports={
    stuSave,
    stuDisplay,
    dataDelete
}