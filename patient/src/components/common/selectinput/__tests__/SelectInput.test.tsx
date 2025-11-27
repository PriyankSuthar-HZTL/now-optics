import { render } from '@testing-library/react'
import SelectInput from '..'
import { SelectInputMock } from '../../../../mocks/input.mock'

describe("SelectInput", () => {
    it("renders a SelectInput when no error", () => {
        render(<SelectInput {...SelectInputMock}/>)
    })

    it("renders a SelectInput when error", () => {
        render(<SelectInput {...SelectInputMock}/>)
    })

    it("renders a SelectInput when input is required", () => {
        render(<SelectInput {...SelectInputMock}/>)
    })

    it("renders a SelectInput when input is  not required", () => {
        render(<SelectInput {...SelectInputMock}/>)
    })
})