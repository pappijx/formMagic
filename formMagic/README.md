# FormMagic ✨

**Create beautiful forms without any coding knowledge!**

FormMagic is a simple, visual form builder that anyone can use to create professional forms in minutes. Just drag, drop, and configure - no technical skills required.

## **What Can You Build?**

- 📝 **Contact Forms** - Let visitors reach out to you
- 📊 **Surveys & Polls** - Gather feedback and opinions  
- 📋 **Registration Forms** - Sign-ups for events or services
- 🏢 **Job Applications** - Collect resumes and candidate info
- 📱 **Feedback Forms** - Customer reviews and suggestions
- 🎯 **Lead Generation** - Capture potential customer details

## **Why Choose FormMagic?**

✅ **No Coding Required** - Visual drag-and-drop interface  
✅ **Works on All Devices** - Mobile, tablet, and desktop friendly  
✅ **Smart Validation** - Automatically check for valid emails, required fields  
✅ **Professional Look** - Clean, modern design that matches any website  
✅ **Quick Setup** - Create forms in minutes, not hours  
✅ **Free to Use** - No hidden costs or subscriptions  

## **How to Create Your First Form**

### **Step 1: Add Your Fields**
1. Look at the **left panel** - you'll see different field types (Text, Email, etc.)
2. **Drag any field** you want and **drop it** on the white canvas area
3. **Repeat** until you have all the fields you need

### **Step 2: Customize Each Field**
1. **Click on any field** you added
2. The **right panel** will show options for that field
3. **Change the label** (what users see)
4. **Make it required** if needed
5. **Add help text** to guide users

### **Step 3: Organize Your Form**
- **Drag fields around** to reorder them
- **Use containers** to group related fields together
- **Adjust column width** to make fields wider or narrower

### **Step 4: Test and Save**
1. Click the **👁️ Preview** button to see how your form looks
2. Click **💾 Save** to keep your work
3. Click **📄 View JSON** to get the code for your website

## **Available Field Types**

| Field Type | Best For | Example |
|------------|----------|---------|
| **Text** | Names, titles, short answers | "What's your name?" |
| **Email** | Email addresses | "Enter your email" |
| **Phone** | Phone numbers | "Your contact number" |
| **Textarea** | Long messages, comments | "Tell us about yourself" |
| **Select** | Choosing from a list | "Select your country" |
| **Radio** | Pick one option | "Choose your size: S, M, L" |
| **Checkbox** | Multiple choices | "Select your interests" |
| **Date** | Birthdays, appointments | "When is your birthday?" |
| **File** | Upload documents, photos | "Upload your resume" |
| **Container** | Group related fields | Personal Info, Address, etc. |

## **Pro Tips for Better Forms**

💡 **Keep it short** - Only ask for information you really need  
💡 **Use clear labels** - "Full Name" instead of just "Name"  
💡 **Group related fields** - Put address fields in a container  
💡 **Make important fields required** - Email for contact forms  
💡 **Add help text** - Explain what format you want  
💡 **Test on mobile** - Many users will fill forms on their phones  

## **Common Use Cases**

### **For Small Businesses**
- Customer contact forms
- Service request forms  
- Newsletter signups
- Event registrations

### **For Organizations**
- Volunteer applications
- Membership forms
- Feedback surveys
- Donation forms

### **For Personal Use**
- Party RSVPs
- Survey friends and family
- Collect information for events
- Simple contact forms for personal websites

---

## **For Developers & Technical Users**

### **Quick Integration**

```bash
# Install and run
npm install
npm run dev
```

### **Key Technical Features**

- **TypeScript** - Full type safety
- **React + Zustand** - Modern state management
- **dnd-kit** - Smooth drag and drop
- **Configuration-driven** - Easy to extend
- **JSON Schema Export** - Standard form definitions

### **Architecture**

```
packages/
├── form-schema/     # Core types and utilities
├── ui/              # Reusable components  
└── configurator/    # Form builder UI
```

### **Extending FormMagic**

Add new field types by updating the configuration:

```typescript
const FIELD_TYPE_CONFIG = {
  newFieldType: {
    accordions: {
      basicProperties: {
        available: true,
        properties: ['label', 'name', 'customProp']
      }
    }
  }
}
```

### **Integration Example**

```typescript
// Export form schema
const formSchema = useBuilderStore.getState().currentForm;

// Use in your app
import { FormRenderer } from '@form-magic/renderer';
<FormRenderer schema={formSchema} onSubmit={handleSubmit} />
```

### **Development Commands**

```bash
npm run build        # Build all packages
npm run test         # Run tests
npm run lint         # Check code quality
npm run type-check   # TypeScript validation
```

---

## **Getting Help**

- 📖 **Documentation** - Check the examples in this README
- 🐛 **Found a bug?** - Create an issue on GitHub
- 💡 **Feature request?** - Let us know what you need
- 🤝 **Want to contribute?** - Pull requests welcome!

## **License**

Open source and free to use for any purpose.

---

**Start building amazing forms today!** 🚀
