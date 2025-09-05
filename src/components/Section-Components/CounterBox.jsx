export default function CounterBox({children, title, shortText, titleClassName="mb-2 text-2xl font-bold dark:text-white", shortTextClassName="font-light text-gray-500 dark:text-gray-400"}) {
  return (
    <>
        {children}
        <h3 className = {titleClassName}>{title}</h3>
        <p  className = {shortTextClassName}>{shortText}</p>
    </>
  )
}
