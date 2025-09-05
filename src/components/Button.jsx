
export default function Button ({text, children, ...rest})  {
  return (
    <>
        <a {...rest}>{children} {text}</a>
    </>
  )
}
