class ViewBookingdetails {
    constructor(page) {
        this.page = page;
        this.bookingReferenceText = page.locator('.flex span[class*="font-medium"]');
        this.cancelBookingBtn = page.locator('button:has-text("Cancel Booking")');
        this.clearAllBookingsBtn = page.locator('button:has-text("Clear all bookings")');
        this.browseEventsBtn = page.locator('button:has-text("Browse Events")');
    }

    async getReferenceText() {
        return await this.bookingReferenceText.textContent();
    }

    async getFieldValue(fieldName) {
        const text = await this.page
            .locator(`//span[text()='${fieldName}']/following-sibling::span`)
            .textContent();

        return text?.trim();
    }

   async clickCancelBooking() {
    return  await this.cancelBookingBtn.click();
    
}

    async clickYesOnCancelPopup() {
        return await this.page.getByText('Yes, cancel it').click();
    }

    async bookngCancelSuccessMsg(){
        return await this.page.getByText('✓Booking cancelled').textContent();
    }

    async clickClearAllBookings() {
        return await this.clearAllBookingsBtn.click();
    }

   
   async clickBrowseEvents() {
        const browseButton = await this.page.getByRole('button', {
    name: 'Browse Events'
     });
     console.log(await browseButton.count());
     console.log('Visible:', await browseButton.isVisible());
     
     try {
    await browseButton.click({ timeout: 5000 });
    console.log('Browse Event button is clicked');
} catch (e) {
    console.log('Browse Events button not available');
}
    }

}

module.exports = { ViewBookingdetails };