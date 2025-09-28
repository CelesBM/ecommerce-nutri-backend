import { User } from "models/user";

export async function getUserById(userId: string) {
  const user = new User(userId);
  await user.pull();
  if (!user.data) {
    throw new Error("User not found");
  }
  return user.data;
}

export async function updateUserById(userId: string, fields: any) {
  const user = new User(userId);
  await user.pull();
  if (!user.data) {
    throw new Error("User not found");
  }
  user.data = { ...user.data, ...fields };
  await user.push();
  return user.data;
}

export async function updateUserAddressById(
  userId: string,
  newAddress: string
) {
  const user = new User(userId);
  await user.pull();
  if (!user.data) {
    throw new Error("User not found");
  }
  user.data.address = newAddress;
  await user.push();
  return user.data;
}
