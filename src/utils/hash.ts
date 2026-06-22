import bcrypt from "bcrypt";

export const hashValue = async (value: string) => {
    return bcrypt.hash(value,10);
}

export const compareValue = async(plain: string, hashed: string) => {
    return bcrypt.compare(plain, hashed);
};