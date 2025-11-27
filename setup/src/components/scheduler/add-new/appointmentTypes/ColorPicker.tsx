import React, { useState } from 'react';
import { SketchPicker, ColorResult } from 'react-color';
import Popover from '@mui/material/Popover';

interface ColorPickerProps {
  anchorEl: HTMLButtonElement | null;
  onClose: () => void;
  defaultColor: string;
  onChange: (color: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ anchorEl, onClose, defaultColor, onChange }) => {
  const [color, setColor] = useState<string>(defaultColor);

  const handleChange = (newColor: ColorResult) => {
    setColor(newColor.hex);
    onChange(newColor.hex);
  };

  return (
    <Popover
      open={Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
    >
      <SketchPicker color={color} onChange={handleChange} />
    </Popover>
  );
};

export default ColorPicker;
