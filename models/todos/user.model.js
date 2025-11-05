import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String, 
      required: true,
      unique: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    }, 

    password: {
      type: String, 
      required: [true, 'Password is required'],
      min: [6, 'Password must be greater than 5 characters']
    }

  }, 
  {timestamps: true}   //createdAt , updatedAt saved kr lefa khud db me 
)   //method tha takes an obj   - yhi obj me data rkhte h ham 


export const User = mongoose.model("User", userSchema)  //takes 2 thing kya model bnau and kiske basis pe bnau



// ye 3 line ka code hmesa same likhenge 