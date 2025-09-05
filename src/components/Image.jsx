export default function Image({src, alt, ...rest}){
    return(
        <img src={src} {...rest} alt={alt} />
    )
}