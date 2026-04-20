import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User, UserDocument } from './src/models/User';
import { Lawyer } from './src/models/Lawyer';
import { config } from './src/config';
import { connectDatabase } from './src/config/database';

// Load environment variables
dotenv.config();

const seedUsers = [
  // Lawyers
  {
    name: 'עו״ד דניאל כהן',
    email: 'daniel.cohen@law.com',
    password: 'password123',
    role: 'lawyer' as const,
    phone: '050-1234567',
    verified: true,
  },
  {
    name: 'עו״ד שרה לוי',
    email: 'sarah.levy@law.com',
    password: 'password123',
    role: 'lawyer' as const,
    phone: '052-9876543',
    verified: true,
  },
  {
    name: 'עו״ד יוסף מזרחי',
    email: 'yosef.mizrahi@law.com',
    password: 'password123',
    role: 'lawyer' as const,
    phone: '054-5555555',
    verified: true,
  },
  {
    name: 'עו״ד רחל גולדברג',
    email: 'rachel.goldberg@law.com',
    password: 'password123',
    role: 'lawyer' as const,
    phone: '053-7777777',
    verified: true,
  },
  {
    name: 'עו״ד מיכאל שטרן',
    email: 'michael.stern@law.com',
    password: 'password123',
    role: 'lawyer' as const,
    phone: '050-8888888',
    verified: true,
  },
  // Clients
  {
    name: 'אבי ישראלי',
    email: 'avi.israeli@gmail.com',
    password: 'password123',
    role: 'client' as const,
    phone: '050-1111111',
    verified: true,
  },
  {
    name: 'מירי כהן',
    email: 'miri.cohen@gmail.com',
    password: 'password123',
    role: 'client' as const,
    phone: '052-2222222',
    verified: true,
  },
  {
    name: 'דוד לוי',
    email: 'david.levy@gmail.com',
    password: 'password123',
    role: 'client' as const,
    phone: '054-3333333',
    verified: true,
  },
  {
    name: 'תמר אברהם',
    email: 'tamar.avraham@gmail.com',
    password: 'password123',
    role: 'client' as const,
    phone: '053-4444444',
    verified: true,
  },
  {
    name: 'יוני דוד',
    email: 'yoni.david@gmail.com',
    password: 'password123',
    role: 'client' as const,
    phone: '050-5555555',
    verified: true,
  },
];

const lawyerProfiles = [
  {
    // Daniel Cohen - Criminal Law
    bio: 'עורך דין פלילי בעל 15 שנות ניסיון. מתמחה בהגנה בתיקים פליליים מורכבים, ערעורים פליליים וייצוג בבית משפט עליון. זכיתי בעשרות תיקים חשובים וידוע ביכולת ההגנה המקצועית שלי.',
    specialties: ['פלילי', 'ערעורים', 'הגנה במשפט עליון'],
    rates: {
      hourly: 800,
      consultation: 500,
    },
    availability: [
      { day: 'sunday', from: '09:00', to: '17:00' },
      { day: 'monday', from: '09:00', to: '17:00' },
      { day: 'tuesday', from: '09:00', to: '17:00' },
      { day: 'wednesday', from: '09:00', to: '17:00' },
      { day: 'thursday', from: '09:00', to: '13:00' },
    ],
    regionsServed: ['תל אביב', 'גוש דן', 'מרכז'],
    rating: 4.8,
    certifications: ['לשכת עורכי הדין', 'מומחה במשפט פלילי'],
  },
  {
    // Sarah Levy - Family Law
    bio: 'עורכת דין למשפחה עם למעלה מ-12 שנות ניסיון. מתמחה בגירושין, הסכמי ממון, משמורת ילדים ותביעות מזונות. גישה רגישה ואמפתית עם דגש על פתרונות מהירים ויעילים למען האינטרס של המשפחה.',
    specialties: ['משפחה', 'גירושין', 'משמורת ילדים', 'הסכמי ממון'],
    rates: {
      hourly: 700,
      consultation: 400,
    },
    availability: [
      { day: 'sunday', from: '10:00', to: '18:00' },
      { day: 'monday', from: '10:00', to: '18:00' },
      { day: 'tuesday', from: '10:00', to: '18:00' },
      { day: 'wednesday', from: '10:00', to: '18:00' },
      { day: 'thursday', from: '10:00', to: '14:00' },
    ],
    regionsServed: ['ירושלים', 'בית שמש', 'מודיעין'],
    rating: 4.9,
    certifications: ['לשכת עורכי הדין', 'מגשרת משפחתית מוסמכת'],
  },
  {
    // Yosef Mizrahi - Real Estate
    bio: 'עורך דין למקרקעין ונדל״ן עם 20 שנות ניסיון עשיר. מתמחה בעסקאות מקרקעין מורכבות, פינוי בינוי, תמ״א 38, קומבינציה ויזמות. ייצגתי מאות לקוחות בעסקאות נדל״ן ושומר על אינטרס הלקוח בצורה הטובה ביותר.',
    specialties: ['נדל״ן', 'מקרקעין', 'פינוי בינוי', 'תמ״א 38'],
    rates: {
      hourly: 900,
      consultation: 600,
    },
    availability: [
      { day: 'sunday', from: '08:00', to: '18:00' },
      { day: 'monday', from: '08:00', to: '18:00' },
      { day: 'tuesday', from: '08:00', to: '18:00' },
      { day: 'wednesday', from: '08:00', to: '18:00' },
      { day: 'thursday', from: '08:00', to: '16:00' },
    ],
    regionsServed: ['חיפה', 'קריות', 'צפון'],
    rating: 4.7,
    certifications: ['לשכת עורכי הדין', 'מומחה למקרקעין'],
  },
  {
    // Rachel Goldberg - Commercial Law
    bio: 'עורכת דין למשפט מסחרי וחברות עם 18 שנות ניסיון. מתמחה בהקמת חברות, חוזים מסחריים, מיזוגים ורכישות, הסכמי שיתוף פעולה ויעוץ משפטי לסטארטאפים. ליווי חברות מהקמה ועד הצלחה.',
    specialties: ['מסחרי', 'חברות', 'חוזים', 'סטארטאפים'],
    rates: {
      hourly: 1000,
      consultation: 700,
    },
    availability: [
      { day: 'sunday', from: '09:00', to: '19:00' },
      { day: 'monday', from: '09:00', to: '19:00' },
      { day: 'tuesday', from: '09:00', to: '19:00' },
      { day: 'wednesday', from: '09:00', to: '19:00' },
      { day: 'thursday', from: '09:00', to: '15:00' },
    ],
    regionsServed: ['תל אביב', 'הרצליה', 'רמת גן'],
    rating: 5.0,
    certifications: ['לשכת עורכי הדין', 'יועצת משפטית לחברות היי-טק'],
  },
  {
    // Michael Stern - Labor Law
    bio: 'עורך דין לדיני עבודה עם 10 שנות ניסיון. מתמחה בייצוג עובדים ומעסיקים, תביעות עבודה, פיטורים לא חוקיים, הטרדות מיניות במקום העבודה ותביעות נגד קרן ההשתלמות. גישה נחושה להשגת זכויות העובד.',
    specialties: ['דיני עבודה', 'תביעות עבודה', 'פיטורים', 'הטרדות מיניות'],
    rates: {
      hourly: 650,
      consultation: 350,
    },
    availability: [
      { day: 'sunday', from: '09:00', to: '17:00' },
      { day: 'monday', from: '09:00', to: '17:00' },
      { day: 'tuesday', from: '09:00', to: '17:00' },
      { day: 'wednesday', from: '09:00', to: '17:00' },
      { day: 'thursday', from: '09:00', to: '14:00' },
    ],
    regionsServed: ['באר שבע', 'דרום', 'אשדוד'],
    rating: 4.6,
    certifications: ['לשכת עורכי הדין', 'מומחה בדיני עבודה'],
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to database
    await connectDatabase();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({ email: { $in: seedUsers.map(u => u.email) } });
    await Lawyer.deleteMany({});

    // Create users
    console.log('👥 Creating users...');
    const createdUsers: UserDocument[] = [];
    for (const userData of seedUsers) {
      const user = new User({
        ...userData,
        passwordHash: userData.password, // Will be hashed by pre-save hook
      });
      await user.save();
      createdUsers.push(user);
      console.log(`   ✅ Created ${user.role}: ${user.name}`);
    }

    // Create lawyer profiles
    console.log('⚖️  Creating lawyer profiles...');
    const lawyers = createdUsers.filter(u => u.role === 'lawyer');
    for (let i = 0; i < lawyers.length; i++) {
      const lawyer = new Lawyer({
        userId: lawyers[i]._id,
        ...lawyerProfiles[i],
      });
      await lawyer.save();
      console.log(`   ✅ Created lawyer profile for: ${lawyers[i].name}`);
    }

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${lawyers.length} Lawyers created`);
    console.log(`   - ${createdUsers.length - lawyers.length} Clients created`);
    console.log('\n🔐 Login credentials (all users):');
    console.log('   Password: password123\n');
    console.log('👨‍💼 Lawyers:');
    lawyers.forEach(l => console.log(`   - ${l.email}`));
    console.log('\n👤 Clients:');
    createdUsers.filter(u => u.role === 'client').forEach(c => console.log(`   - ${c.email}`));

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeding
seedDatabase();

