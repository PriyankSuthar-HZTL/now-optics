import { render } from '@testing-library/react'
import DateInput from '..'
import { InputMock } from '../../../../mocks/input.mock'

describe("DateInput", () => {
    it("renders a DateInput when no error", () => {
        render(<DateInput {...InputMock}/>)
    })

    it("renders a DateInput when error", () => {
        render(<DateInput {...InputMock}/>)
    })

    it("renders a DateInput when input is required", () => {
        render(<DateInput {...InputMock}/>)
    })

    it("renders a DateInput when input is  not required", () => {
        render(<DateInput {...InputMock}/>)
    })
})