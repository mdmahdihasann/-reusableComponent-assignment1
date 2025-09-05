export default function ListItems({children, text, ClassName="flex space-x-3", spanClassName="text-base font-medium leading-tight text-gray-900 dark:text-white" ,...rest}){
    return(
        <>
            <li className={ClassName} {...rest}>
                {children} <span className={spanClassName}>{text}</span>
            </li>
        </>
    )
}