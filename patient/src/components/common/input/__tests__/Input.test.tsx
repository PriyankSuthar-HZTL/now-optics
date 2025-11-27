import { render } from '@testing-library/react'
import Input from '..'
import { InputMock } from '../../../../mocks/input.mock'

describe("Input", () => {
    it("renders a Input when no error", () => {
        render(<Input {...InputMock}/>)
    })

    it("renders a Input when error", () => {
        render(<Input {...InputMock}/>)
    })

    it("renders a Input when input is required", () => {
        render(<Input {...InputMock}/>)
    })

    it("renders a Input when input is  not required", () => {
        render(<Input {...InputMock}/>)
    })
})