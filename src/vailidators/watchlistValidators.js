import {z} from 'zod';

const add_to_watchlist_schema=z.object({
    movieId:z.string().uuid(),
    status:z.enum(["PLANNED","WATCHING","COMPLETED","DROPPED"],{
        error:()=>({
            message:"Status must be one of the following:PLANNED,WATCHING,COMPLETED,DROPPED"
        })
    }).optional(),
    //if not coerce rating:5 and rating:"5" will be treated differently
    rating:z.coerce.number() //try to convert the incoming value to a number first and then validate it
    .int("Rating must be an Integer")
    .min(1,"Rating must be between 1 and 10")
    .max(10,"Rating must be between 1 and 10")
    .optional(),
    notes:z.string().optional()
});

export {add_to_watchlist_schema};