#!/usr/bin/env node

/**
 * SparkleQuest Setup Verification Script
 * Checks that your project is ready for deployment
 */

import fs from 'fs';
import path from 'path';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  const fullPath = path.join(process.cwd(), filePath);
  if (fs.existsSync(fullPath)) {
    log(`✓ ${description}`, 'green');
    return true;
  } else {
    log(`✗ ${description} (missing: ${filePath})`, 'red');
    return false;
  }
}

function checkEnvVariable(key) {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    log(`✗ .env file not found`, 'red');
    return false;
  }

  const content = fs.readFileSync(envPath, 'utf-8');
  if (content.includes(key) && !content.includes(`${key}=your_`)) {
    log(`✓ ${key} configured`, 'green');
    return true;
  } else {
    log(`✗ ${key} not configured or placeholder value used`, 'yellow');
    return false;
  }
}

function checkGitignore() {
  const gitignorePath = path.join(process.cwd(), '.gitignore');
  if (!fs.existsSync(gitignorePath)) {
    log(`✗ .gitignore file not found`, 'red');
    return false;
  }

  const content = fs.readFileSync(gitignorePath, 'utf-8');
  if (content.includes('.env')) {
    log(`✓ .env is in .gitignore (secrets safe)`, 'green');
    return true;
  } else {
    log(`✗ .env not in .gitignore (⚠️ security risk!)`, 'red');
    return false;
  }
}

function checkPackageJson() {
  const packagePath = path.join(process.cwd(), 'package.json');
  if (!fs.existsSync(packagePath)) {
    log(`✗ package.json not found`, 'red');
    return false;
  }

  try {
    const content = JSON.parse(fs.readFileSync(packagePath, 'utf-8'));
    const requiredDeps = ['firebase', 'react', 'react-dom', 'react-router-dom'];
    const missing = requiredDeps.filter(dep => !content.dependencies?.[dep]);

    if (missing.length === 0) {
      log(`✓ All required dependencies present`, 'green');
      return true;
    } else {
      log(`✗ Missing dependencies: ${missing.join(', ')}`, 'red');
      return false;
    }
  } catch (err) {
    log(`✗ Error reading package.json: ${err.message}`, 'red');
    return false;
  }
}

function main() {
  log('\n=== SparkleQuest Setup Verification ===\n', 'blue');

  const checks = [];

  // Essential files
  log('\n📂 Checking Essential Files:', 'blue');
  checks.push(checkFile('src/firebase.js', 'Firebase initialization'));
  checks.push(checkFile('src/contexts/AuthContext.jsx', 'Auth context'));
  checks.push(checkFile('src/contexts/DataContext.jsx', 'Data context'));
  checks.push(checkFile('firestore.rules', 'Firestore security rules'));
  checks.push(checkFile('.env.example', 'Environment template'));

  // Security
  log('\n🔐 Checking Security:', 'blue');
  checks.push(checkGitignore());

  // Environment variables
  log('\n🔑 Checking Environment Variables:', 'blue');
  const requiredEnvVars = [
    'VITE_FIREBASE_API_KEY',
    'VITE_FIREBASE_AUTH_DOMAIN',
    'VITE_FIREBASE_PROJECT_ID',
    'VITE_FIREBASE_STORAGE_BUCKET',
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'VITE_FIREBASE_APP_ID',
  ];

  const envFile = path.join(process.cwd(), '.env');
  if (fs.existsSync(envFile)) {
    const envContent = fs.readFileSync(envFile, 'utf-8');
    for (const envVar of requiredEnvVars) {
      const hasVar = envContent.includes(`${envVar}=`) && !envContent.includes(`${envVar}=your_`);
      if (hasVar) {
        log(`✓ ${envVar}`, 'green');
        checks.push(true);
      } else {
        log(`✗ ${envVar} (not set or placeholder value)`, 'yellow');
        checks.push(false);
      }
    }
  } else {
    log(`✗ .env file not found`, 'red');
    for (const envVar of requiredEnvVars) {
      checks.push(false);
    }
  }

  // Dependencies
  log('\n📦 Checking Dependencies:', 'blue');
  checks.push(checkPackageJson());

  // Documentation
  log('\n📖 Checking Documentation:', 'blue');
  checks.push(checkFile('PRODUCTION_SETUP.md', 'Production setup guide'));
  checks.push(checkFile('DEPLOYMENT_CHECKLIST.md', 'Deployment checklist'));
  checks.push(checkFile('README.md', 'README with instructions'));

  // Summary
  const passed = checks.filter(c => c).length;
  const total = checks.length;
  const percentage = Math.round((passed / total) * 100);

  log('\n=== Summary ===\n', 'blue');
  if (percentage === 100) {
    log(`✓ All checks passed! (${passed}/${total})`, 'green');
    log('\n✅ Your project is ready for deployment!\n', 'green');
    log('Next steps:', 'blue');
    log('1. Run: npm run build');
    log('2. Deploy to Vercel (see PRODUCTION_SETUP.md)');
    log('3. Add Firebase authorized domain');
    log('4. Test production Google sign-in\n');
    process.exit(0);
  } else if (percentage >= 80) {
    log(`⚠️  Most checks passed (${passed}/${total})`, 'yellow');
    log('\nFix the failing checks before deploying.\n', 'yellow');
    process.exit(1);
  } else {
    log(`✗ Critical issues found (${passed}/${total})`, 'red');
    log('\nPlease review and fix all issues before deploying.\n', 'red');
    log('See PRODUCTION_SETUP.md for detailed instructions.\n', 'blue');
    process.exit(1);
  }
}

main();
