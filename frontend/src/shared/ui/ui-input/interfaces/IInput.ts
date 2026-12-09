type tInputTextType = 'text' | 'email' | 'password' | 'url' | 'search'

export interface IInput {
    placeholder: string
    typeInput?: 'base' | 'auth' | 'search'
    type: tInputTextType
    className?: string
    required?: boolean
    name?: string
    value?: string | number
    onChange?: (name: string, value: string | number) => void
}