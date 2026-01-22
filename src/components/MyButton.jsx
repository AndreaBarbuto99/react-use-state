

export default function MyButton({ title, description, setSelectedP }) {
    return (

        <>
            <button type="button"
                onClick={() => setSelectedP(description)}

            >{title}</button>

        </>
    )
}