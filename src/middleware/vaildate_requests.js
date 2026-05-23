

export const validate_request=(schema)=>{
    return (req,res,next)=>{
        const result=schema.safeParse(req.body);//safeParse->function of zod object, tries to check if req.body matches schema
         
        if(!result.success){
            
            const formatted = result.error.format();

            const flatErrors = Object.values(formatted)
                .flat()
                .filter(Boolean)
                .map((err) => err._errors)
                .flat();

            return res.status(400).json({ message: flatErrors.join(", ") });
        }

        next();
    };
};