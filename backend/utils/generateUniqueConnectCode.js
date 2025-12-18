//using nanoid = package for generating unique ids
import { customAlphabet } from "nanoid";
import User from "../models/User.js"

//gnerating random 6 digit password
const generateCode = customAlphabet('0123456789',6)

const generateUniqueConnectCode = async () => {
    let code,exists;

    do{
        code= generateCode();
        exists = await User.exists({connectCode : code})
    }while (exists);

    return code;
}

export default generateUniqueConnectCode;