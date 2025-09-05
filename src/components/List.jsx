export default function List({children, ClassName="pt-8 space-y-5 border-t border-gray-200 my-7 dark:border-gray-700", ...rest}){
    return(
        <>
            <ul className={ClassName} {...rest}>
                {children}
            </ul>
        </>
    )
}