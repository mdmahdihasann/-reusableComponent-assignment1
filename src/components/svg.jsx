export default function SVG({children, ...rest}){
    return(
        <svg {...rest}>{children}</svg>
    )
}