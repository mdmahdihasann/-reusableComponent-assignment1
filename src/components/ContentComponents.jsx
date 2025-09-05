export default function ContentComponents({
    title,
    description,
    shortTitle,
    titleClassName,
    descClassName,
    children
}){
    return(
        <>
            {title && <h2 className={titleClassName}>{title}</h2>}
            {description && <p className={descClassName}>{description}</p>}
            {children}
            {shortTitle && <p className={descClassName}>{shortTitle}</p>}
        </>
    )
}