import express from "express";
import { add_to_watchlist, removeFromWatchlist, updateWatchlistItem } from "../controllers/watchlistController.js";
import { authmiddleware } from "../middleware/auth_middleware.js";
import { validate_request } from "../middleware/vaildate_requests.js";
import { add_to_watchlist_schema } from "../vailidators/watchlistValidators.js";

const router=express.Router();

router.use(authmiddleware); // applied to all routes below

router.post("/",validate_request(add_to_watchlist_schema),add_to_watchlist); // here validate request only applied to this route

//we can directly add the movie_id we want to delete in the url
router.delete("/:id",removeFromWatchlist); 

router.put("/:id",updateWatchlistItem);


export default router;
