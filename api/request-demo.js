export async function POST(request) {
  try {
    const body = await request.json();
    const errors = {};

    if (!body.name || body.name.trim().length === 0) {
      errors.name = 'Name is required';
    }

    if (!body.email || body.email.trim().length === 0) {
      errors.email = 'Work email is required';
    } else {
      // simple email validation
      const email = body.email.trim().toLowerCase();
      const emailRegex = /^(([^<>()\[\]\\.,;:\s@\"]+(\.[^<>()\[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
      if (!emailRegex.test(email)) {
        errors.email = 'Enter a valid email address';
      }
    }

    if (!body.company || body.company.trim().length === 0) {
      errors.company = 'Company is required';
    }

    if (Object.keys(errors).length > 0) {
      return new Response(JSON.stringify({ errors }), { status: 400 });
    }

    // Here you would normally store the data or forward the lead to a CRM
    // For prototype, we simulate successful storage
    return new Response(JSON.stringify({ message: 'Request received' }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400 });
  }
}

//# sourceURL=api/request-demo.js
