

export default function MyButton(props) {
    const { title, isActive, description, onClickToggle } = props
    return (

        <>
            <button
                onClick={onClickToggle}

            >{title}</button>
            {isActive ? <div>{description}</div> : ""}
        </>
    )
}