type PropsType = {
    placeholders: string
    Change : any
}

export function TextInput({ placeholders ,Change }: PropsType) {
 

    return (<input
        style={{
            padding: 10,
            margin: 10,
            borderColor: "black",
            borderWidth: 1,

        }
        }
        placeholder={placeholders}
       onChange={Change}
    ></input >)
}