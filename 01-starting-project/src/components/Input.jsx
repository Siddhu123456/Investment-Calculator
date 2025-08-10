

export default function Input({name, value, onValueChange, children}){
    return(
        <div className = "input">
            <label htmlFor = {name}>{children}</label>
            <input name = {name} type = "number" value = {value} onChange = {(event) => onValueChange(event,name)}/>
        </div>
    )
}