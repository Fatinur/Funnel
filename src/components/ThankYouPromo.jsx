const ThankYouPromo = ({ email, onContinue }) => {
  return (
    <section className="bg-gray-100 px-6 py-12 text-center">
      <h2 className="text-3xl font-bold text-gray-900">Thank You!</h2>
      <p className="mt-4 text-lg text-gray-700">
        Your email <span className="font-semibold">{email}</span> has been successfully submitted.
      </p>
      <p className="mt-2 text-gray-600">
        Check your inbox for your 10% off promo code and start shopping today!
      </p>
      <button
        onClick={onContinue}
        className="mt-6 px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg"
      >
        Continue Shopping
      </button>
    </section>
  );
};

export default ThankYouPromo;