import { Router } from "express";
import { deflate } from "node:zlib";

const router = Router()

// Definiendo typos para request
type User = {
    id: string,
    name: string,
}

router.get('/', (req, res) => {
    res.send("Hello, world!");
});

router.post('/', (req, res) => {
    const {name, id} = req.body as User;
    console.log(`Usuario name: ${name} con id: ${id}, request POST.`);
    res.send('ok');
})


export default router;