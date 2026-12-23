const cl = console.log;

// SweetAlert Function
function snackBar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2500,
        showConfirmButton: false
    });
}



// Step 1: Payment Process
function paymentProcess() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() >= .2;

            if (success) {

                let data = `Payment: Your payment has been successfully completed.`;

                resolve(data);

            } else {

                let err = `Payment: Unfortunately, your payment has failed.`;

                reject(err);

            }

        }, 800);

    });

}



// Step 2
// : Order Placed
function orderPlaced() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() >= .3;

            if (success) {

                let data = `Order Placed: Your order has been successfully placed.`;

                resolve(data);

            } else {

                let err = `Order Placed: Sorry! Your order could not be placed.`;

                reject(err);

            }

        }, 1000);

    });

}


// Step 3: Product Packing
function productPacking() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() >= .2;

            if (success) {

                let data = `Packing: Your product has been packed successfully.`;

                resolve(data);

            } else {

                let err = `Packing: Sorry! Product packing failed.`;

                reject(err);

            }

        }, 700);

    });

}


// Step 4: Product Delivery
function productDelivery() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = Math.random() >= .2;

            if (success) {

                let data = `Delivery: Your product has been delivered successfully.`;

                resolve(data);

            } else {

                let err = `Delivery: Unfortunately, product delivery failed.`;

                reject(err);

            }

        }, 600);

    });

}


// Promise Chaining

orderPlaced()

    .then(res => {

        cl(res);

        return paymentProcess();

    })

    .then(res => {

        cl(res);

        return productPacking();

    })

    .then(res => {

        cl(res);

        return productDelivery();

    })

    .then(res => {

        cl(res);

        snackBar(
            'Congratulations! Your order has been completed!',
            'success'
        );

    })

    .catch(err => {

        cl(err);

        snackBar(
            'Sorry! Your order process has failed!',
            'error'
        );

    });