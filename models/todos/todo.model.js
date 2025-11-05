import mongoose from 'mongoose'

const todo = new mongoose(
  {
    content: {
      type: String, 
      required: true,
    },
    
    complete: {
      type: Boolean, 
      default: false
    }, 

    createdBy: {    // ab iska relation hona chahiye user k sath me 
      type: mongoose.Schema.Types.ObjectId,   // this is also a type that means i am going to give some refernce of other model maybe user or subtodo
      ref: "User"
    }, 

    sub_Todo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sub_todo"
      }
    ]   // array of subtodos
  }, 

  {timespan: true}
)

export const Todo = mongoose.model("Todo", todo)