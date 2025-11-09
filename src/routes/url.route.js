import express from 'express'
import { shortUrl } from '../controller/UrlShort.controller.js';


const router= express.Router();

router.post('/add',shortUrl)

export default router