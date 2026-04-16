import fs from "fs/promises";

export const readFile = async () => {
    return JSON.parse(await fs.readFile("./user.json", "utf-8"))
}
export const writeFile = async ({data}) => {
    return fs.writeFile("./user.json",typeof data =="string" ? data:JSON.stringify(data))
}










