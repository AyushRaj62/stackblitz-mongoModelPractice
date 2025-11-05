import mongoose, { Types } from 'mongoose'

const sun_todo = new mongoose(
  {
    content: {
      type: String, 
      reqired: true, 
    }, 

    complete: {
      type: Boolean, 
      default: false
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    } 
  }, 

  {timespan: true}
)

export const Sub_todo = mongoose.model("Sub_todo", Sub_todo)