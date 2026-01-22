export const INCREMENT = 'INCREMENT with hoang';

export const DECREMENT = 'DECREMENT';

export const increaseCounter = () => {
    return {
        type: INCREMENT,
    };
};

export const decreaseCounter = () => {
    return {
        type: DECREMENT,
    };
};