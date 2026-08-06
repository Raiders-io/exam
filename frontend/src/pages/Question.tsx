import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"

export default function Question() 
{
    return (<CreateQuestion />)
}

export function CreateQuestion()
{
    return (
        <div className="flex flex-col gap-4">
            <Input placeholder="Question" />
            <Input placeholder="Answer" />
            <Button>Submit</Button>
        </div>
    )
}
