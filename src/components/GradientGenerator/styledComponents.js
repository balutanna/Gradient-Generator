// Style your elements here
import styled from 'styled-components/macro'

export const GradientGeneratorContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-image: linear-gradient(${props => props.gradientValue});
`

export const ResponsiveContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 90%;
  max-width: 550px;
  @media screen and (min-width: 768px) {
    max-width: 1140px;
  }
`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 24px;
  @media screen and (min-width: 768px) {
    font-size: 36px;
  }
`

export const DirectionsDescription = styled.p`
  color: #ededed;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 16px;
`

export const GradientDirectionList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0px;
  width: 100%;
  max-width: 400px;
`

export const ColorsPickersDescription = styled.p`
  color: #ededed;
  font-family: 'Roboto';
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 16px;
  margin-top: 24px;
`

export const ColorPickerContainer = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  max-width: 300px;
  margin-bottom: 24px;
`

export const CustomInputAndColorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ColorValue = styled.p`
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
`

export const CustomInput = styled.input`
  width: 80px;
  height: 40px;
  background-color: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  outline: none;
`

export const GenerateButton = styled.button`
  color: #1e293b;
  background-color: #00c0b4;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  border-radius: 6px;
  border: none;
  min-width: 25px;
  padding-left: 24px;
  padding-top: 12px;
  padding-bottom: 12px;
  padding-right: 24px;
  cursor: pointer;
  outline: none;
`

export const ListItem = styled.li`
  width: 48%;
  list-style-type: none;
  margin-bottom: 12px;
  @media screen and (min-width: 768px) {
    width: 23%;
  }
`

export const DirectionButton = styled.button`
  text-align: center;
  color: #1e293b;
  background-color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  font-weight: 600;
  width: 100%;
  border-radius: 6px;
  border: none;
  padding-top: 10px;
  padding-bottom: 10px;
  outline: none;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  cursor: pointer;
`