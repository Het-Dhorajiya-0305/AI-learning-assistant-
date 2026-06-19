const errorHandler=(err,req,res,next)=>{
    let statusCode=err.statusCode||500;
    let message=err.message||"Internal Server Error";

    if(err.name==="CastError"){
        message=`Resource not found. Invalid: ${err.path}`;
        statusCode=404;
    }

    if(err.code===11000){
        const field=Object.keys(err.keyValue)[0];
        message=`${field} already exists`;
        statusCode=400;
    }

    if(err.name==="ValidationError"){
        message=Object.values(err.errors).map(value=>value.message).join(", ");
        statusCode=400;
    }

    if(err.code ==='LIMIT_FILE_SIZE'){
        message="File size is too large. Maximum limit is 10MB";
        statusCode=400;
    }

    if(err.name==='JsonWebTokenError')
    {
        message="Token expires, please login again";
        statusCode=400;
    }

    console.error('Error:',{
        message:err.message,
        stack:process.env.NODE_ENV === 'development' ? err.stack : undefined
    })

    return res.status(statusCode).json({
        success:false,
        error:message,
        statusCode ,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    })
}


export default errorHandler;