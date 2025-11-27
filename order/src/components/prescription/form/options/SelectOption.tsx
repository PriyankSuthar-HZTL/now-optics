import React from "react";
import style from "./Options.module.scss";
import selectOptionStyle from "./SelectOption.module.scss";
import {
  FormControl,
  Select,
  MenuItem,
  Box,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import {
  AddonsProps,
  OptionDTO,
  SelectOptionProps,
} from "@/types/PrescriptionType.types";

function SelectOption(props: SelectOptionProps) {
  const getValue = () => {
    const value = props.Options.find((option) => option.IsDefault);
    if (value) return value;

    return null;
  };

  const [current, setCurrent] = React.useState<OptionDTO | null>(getValue());
  const [selectedAddons, setSelectedAddons] = React.useState<AddonsProps[]>([]);
  const [showMore, setShowMore] = React.useState<boolean>(false);

  const handleShowMore = () => {
    setShowMore((prev) => !prev);
  };

  return (
    <div>
      {props.Options.length > 1 ? (
        <FormControl fullWidth sx={{ mb: 1 }}>
          <Select
            id="demo-simple-select"
            value={current?.Title}
            onChange={(e) => {
              const value = props.Options.find(
                (option) => option.Title === e.target.value
              );
              if (value) setCurrent(value);
            }}
            disabled={!props.selected}
            className={selectOptionStyle.selectOption}
            size="small"
          >
            {props.Options.map((option, idx) => {
              return (
                <MenuItem key={idx} value={option.Title}>
                  <div className={selectOptionStyle.menuStyle}>
                    <div>{option.Title}</div>
                    <span className={style.price}>
                      {option?.Price < option?.ListPrice && (
                        <span className={selectOptionStyle.oldPrice}>
                          ${option?.ListPrice}
                        </span>
                      )}

                      {option?.Price ? `$${option?.Price}` : "FREE"}
                    </span>
                  </div>
                </MenuItem>
              );
            })}
          </Select>
        </FormControl>
      ) : (
        <div
          style={{ display: "flex", justifyContent: "space-between" }}
          onClick={() => setCurrent(props.Options?.[0])}
        >
          <p className={style.optionName}>{props.Options[0]?.Title}</p>
          <span className={style.price}>
            {props.Options[0]?.Price < props.Options[0]?.ListPrice && (
              <span className={style.oldPrice}>
                ${props.Options[0]?.ListPrice}
              </span>
            )}

            {props.Options[0]?.Price ? `$${props.Options[0]?.Price}` : "FREE"}
          </span>
        </div>
      )}
      <div>
        <span className={style.showMore} onClick={() => handleShowMore()}>
          {showMore ? "Show Less" : "Show More"}
        </span>
        {showMore && <p>{props.Description}</p>}
      </div>
      <div>
        {props.Addons?.map((addon, idx) => (
          <Box
            key={idx}
            sx={{ display: "flex", justifyContent: "space-between" }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedAddons.includes(addon)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedAddons((prev) => [...prev, addon]);
                    } else {
                      setSelectedAddons((prev) =>
                        prev.filter((item) => item !== addon)
                      );
                    }
                  }}
                  name="checkedB"
                  color="primary"
                />
              }
              label={addon.Title}
            />

            <span className={style.price}>
              {addon?.Price < addon?.ListPrice && (
                <span className={style.oldPrice}>${addon?.ListPrice}</span>
              )}

              {addon?.Price ? `$${addon?.Price}` : "FREE"}
            </span>
          </Box>
        ))}
      </div>
    </div>
  );
}

export default SelectOption;
