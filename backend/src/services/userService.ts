import { userRepository } from "../repository/userRepository.js"


export const getUsersService = async ()=> {

    const users = await userRepository.getUsers()

    return users
}

export const getProfileService = async (userId:number) => {
    const user = await userRepository.getProfile(userId)

    if(!user){
        throw new Error("User not found")
    }

    return user
}

//   userId: number,
//   data: {
//     name?: string;
//     username?: string;
//     email?: string;
//   },
// ) => {
//   const user = await userRepository.findById(userId);

//   if (!user) {
//     throw new Error("User not found");
//   }

//   // Check username uniqueness
//   if (data.username && data.username !== user.username) {
//     const existingUsername = await userRepository.findByUsername(
//       data.username,
//     );

//     if (existingUsername) {
//       throw new Error("Username already exists");
//     }
//   }

//   // Check email uniqueness
//   if (data.email && data.email !== user.email) {
//     const existingEmail = await userRepository.findByEmail(data.email);

//     if (existingEmail) {
//       throw new Error("Email already exists");
//     }
//   }

//   return userRepository.updateProfile(userId, data);
// };