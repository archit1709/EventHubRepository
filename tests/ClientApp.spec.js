//const test = require('@playwright/test');
import { expect, test } from '@playwright/test';

import { BookingConfirmation } from '../Pageobjects/BookingConfirmation';
import { viewBooking } from '../Pageobjects/viewBooking';
import { ViewBookingdetails } from '../Pageobjects/ViewBookingdetails';
import { POManager } from '../Pageobjects/POManager';

test('Client App module' , async ( {page} ) => {

    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByLabel('Email').fill('gupta.archit27@gmail.com');
    await page.getByLabel('Password').fill('darshan08!AB');
    await page.locator('button:has-text("Sign In")').click();

    expect(await page.getByText('Featured Events')).toHaveText('Featured Events');
    await page.locator('a:has-text("Book Now")').nth(0).click();



    //confirm booking page
    const bookingConfirmation = new BookingConfirmation(page);
   await bookingConfirmation.enterCustomerName('Archit Gupta');
    await bookingConfirmation.enterCustomerEmail('gupta.archit27@gmail.com');
    await bookingConfirmation.enterCustomerPhone('1234567890');
    await bookingConfirmation.clickConfirmBooking();

    
    const ViewBooking = new viewBooking(page);
    const referenceText = await ViewBooking.getReferenceText();
    console.log(referenceText);
    await ViewBooking.clickViewBooking();

    //view My booking page
    const referenceText2 = await ViewBooking.getReferenceText();
    console.log(referenceText2);

    expect(referenceText).toEqual(referenceText2);

    const bookingDetails = await ViewBooking.getBookingDetails();
    console.log('view booking page RefNo{} ' +bookingDetails.bookingRef);
    console.log('view booking page Event Name: ' +bookingDetails.eventName);
    console.log('view booking page Location: ' +bookingDetails.location);

    await ViewBooking.clickViewDetails();
    //view booking details page
    const viewBookingDetails = new ViewBookingdetails(page);
    const eventValue = await viewBookingDetails.getFieldValue('Event');
    console.log('view booking details page Event: ' +eventValue);
    const venueValue = await viewBookingDetails.getFieldValue('Venue');
    console.log('view booking details page Venue: ' +venueValue);
    const cityValue = await viewBookingDetails.getFieldValue('City');
    console.log('view booking details page City: ' +cityValue);

    expect(bookingDetails.eventName).toEqual(eventValue);
    expect(bookingDetails.location).toEqual(cityValue);
    //cancel booking
    await viewBookingDetails.clickCancelBooking();
    await viewBookingDetails.clickYesOnCancelPopup();
    const msg= await viewBookingDetails.bookngCancelSuccessMsg();
    console.log('Booking Cancel Success Message: ' +msg);
    expect(msg).toEqual('✓Booking cancelled successfully×');

    //clear all bookings
    page.once('dialog', dialog => dialog.accept());
    await viewBookingDetails.clickClearAllBookings();
    //browse events if all bookings are cleared
    await viewBookingDetails.clickBrowseEvents();
       
})

// test.describe('Booking Confirmation module' , async ( {page} ) => {

//    const bookingConfirmation = new BookingConfirmation(page);
//    await bookingConfirmation.enterCustomerName('Archit Gupta');
//     await bookingConfirmation.enterCustomerEmail('gupta.archit27@gmail.com');
//     await bookingConfirmation.enterCustomerPhone('1234567890');
//     await bookingConfirmation.clickConfirmBooking();
    
// })
