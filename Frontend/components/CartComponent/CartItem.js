import React from 'react';
import {
  Box,
  IconButton,
  Typography,
  Button
} from "@mui/material";
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import styles from "./style.module.css";
import Image from 'next/image';
import { useDispatch } from "react-redux";

const CartItem = ({ dish, count, onUpdate, onRemove }) => {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    onUpdate(dish.id, count + 1);
  };

  const handleDecrement = () => {
    if (count > 1) {
      onUpdate(dish.id, count - 1);
    } else {
      onRemove(dish.id);
    }
  };

  const handleRemove = () => {
    onRemove(dish.id);
  };

  return (
    <Box className={styles.box}>
      <Image
        src={dish.imageUrl}
        alt={dish.name}
        className={styles.image}
        width={126}
        height={126}
        unoptimized
      />
      <div>
        <h4 className={styles.title}>{dish.name}</h4>
        <span className={styles.weight}>{dish.weight}{dish.unit}</span>
        <span className={styles.price}>{dish.price} ₽</span>
      </div>
      <Box className={styles.box__counter}>
        <IconButton 
          aria-label="reduce" 
          onClick={handleDecrement}
          className={styles.counter__btn}
        >
          <RemoveIcon />
        </IconButton>
        <Typography variant="body1" className={styles.count}>
          {count}
        </Typography>
        <IconButton 
          aria-label="increase" 
          onClick={handleIncrement}
          className={styles.counter__btn}
        >
          <AddIcon />
        </IconButton>
      </Box>
      <Typography variant="h6" className={styles.total}>
        {dish.price * count} ₽
      </Typography>
      <IconButton 
        aria-label="delete" 
        onClick={handleRemove}
        className={styles.delete__btn}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  );
};

export default CartItem;