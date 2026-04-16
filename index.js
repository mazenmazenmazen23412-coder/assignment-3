// part 1
//! 1-1
import http from "http";

import fs from "fs";
const stream = fs.createReadStream("./big.txt", {
    encoding: "utf-8"
})
stream.on("data", (chunk) => {
    console.log("new chunk");
    console.log(chunk);
})
stream.on("end", () => {
    console.log("end");
    
})

//!1-2
const stream1 = fs.createReadStream("./source.txt",{
    encoding:"utf-8"
})
const writeStream = fs.createWriteStream("./dest.txt",{
    encoding:"utf-8"
})
stream1.on("data", (chunk) => {
    writeStream.write(chunk)
})
stream1.on("end", () => {
    writeStream.end()
    console.log("File copied using streams");
})
//!1-3
import zlib, { createGzip } from "zlib";

const readstream = fs.createReadStream("./data.txt")

const gzlib = createGzip()

const Write_stream = fs.createWriteStream("./data.txt.gz")
readstream.pipe(gzlib).pipe(Write_stream)

//part 2

//!2-1
import { readFile,writeFile } from "./utils.js";
http.createServer(async(req, res) => {
    const { url, method } = req
    
        if (url=="/user" &&method == "GET") {
            const users = await readFile()
            res.write(JSON.stringify(users))
            return res.end()
        } else if (url=="/user"&&method == "POST") {
            let data = ""
            req.on("data", (chunk) => {
                data += chunk
            })
            req.on("end", async () => {
                data = JSON.parse(data);
                const { name, age, email } = data;
                const users = await readFile()
                const isEmailExist = users.findIndex(user => {
                    return user.email == email
                })
                if (isEmailExist > -1) {
                    res.write(JSON.stringify({ message: "Email already exist" }))
                    return res.end()
                }
                const newuser = {
                    id: users.length ? users[users.length - 1].id + 1 : 1,
                    name,
                    age,
                    email
                }
                users.push(newuser)
                await writeFile({ data: users })
                res.write(JSON.stringify({ message: "User added successfully." }))
                return res.end()
            })


        } else if (url.startsWith("/user/") && method == "GET") { //!2-5
        const id = Number(url.split("/")[2]);

        readFile().then(user => {
            const users = user.findIndex(u => u.id == id);

            if (!users) {
                res.write(JSON.stringify({ message: "User not found" }));
                return res.end();
            }

            res.write(JSON.stringify(users));
            res.end();
        });
    }
        //!2-2
        else if (url.startsWith("/user/") && method =="PATCH") { 
            const id = Number(url.split("/")[2])
            let data = ""
            req.on("data", (chunk) => {
                data +=chunk
            })
            req.on("end", async () => {
                data = JSON.parse(data)
                const {  name, email, age } = data
                const users = await readFile()
                const index = users.findIndex(user => {
                    return user.id == id
                })
                if (index == -1) {
                    res.write(JSON.stringify({ message: "User not found" }))
                    return res.end()
                }
                if (email) {
                    const isexist = users.findIndex(user => {
                        return user.email ==email && user.id !=id
                    })
                    if (isexist) {
                        res.write(JSON.stringify({ message: "Email already exists" }))
                        return res.end()
                    }
                    users[index].email =email
                }
                users[index].name = name ||users[index].name
                users[index].age = age || users[index].age
                await writeFile({ data: users })
                res.write(JSON.stringify({ message: "Updated successfully" }))
                return res.end()
            })

        }
        else if (url=="/user"&&method=="DELETE") { //!2-3
            let data = ""
            req.on("data", (chunk) => {
                data+=chunk
            })
            req.on("end",async () => {
                data = JSON.parse(data)
                const { userId } = data
            const users =await readFile()
                const index = users.findIndex(user => {
                    return user.id ==userId
                })
                if (index==-1) {
                    res.write(JSON.stringify({message: "user not found"}))
                    return res.end()
                }
                users.splice(index, 1)
                await writeFile({ data: users })
                res.write(JSON.stringify({ message:"user delete successfully"}))
                return res.end()
            })
        }
    }).listen(3000, () => {
    console.log("server runnig on port 3000");
    
})
//part 3
//! 3-1
//? node.js event loop => is the system that lets node.js handle many tasks without waiting
//? if checks completed tasks and runs their callbacks in order
//?
//! 3-2
//? Libuv is a C library that gives Node.js two main things =>
//? Event Loop => watches for completed tasks and runs their callbacks
//? Thread Pool => runs slow operations (files, crypto, DNS) in the background so JS never freezes.
//! 3-3
//? Node.js Async Under the Hood

//? Node.js uses 3 things together =>
    //
//? Call Stack => runs your JS code line by line
//? Libuv => takes slow tasks (files, network) and runs them in the background
//? Event Loop => when a task finishes, puts the callback back in the Call Stack
//!3-4

//? Call Stack => runs your code, one thing at a time, top to bottom
//? Event Queue => waiting room for callbacks that are ready to run
//?Event Loop => watchman  checks if Call Stack is empty, then moves callbacks from Queue to Stack

//!3-5
//? Node.js Thread Pool
//?background threads Libuv uses for slow tasks.
//?Runs in Thread Pool
//?fs.readFile and crypto / bcrypt and DNS

//! 3-6
//? Blocking vs Non-Blocking
//? Blocking => stops everything until done
//? Non-Blocking => keeps running, comes back when done






















