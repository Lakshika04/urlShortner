import express from 'express'
import { reDirect, shortUrl } from '../controller/UrlShort.controller.js';


const router= express.Router();

router.post('/add',shortUrl)
router.get('/:shortID',reDirect)

export default router