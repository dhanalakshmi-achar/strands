import { supabase } from '../store/supabaseClient';
import { sendHairScanReportEmail } from '../utils/emailService';

/**
 * Retrieves all historical hair scan reports for the authenticated user
 */
export async function getHairScans() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data: scans, error } = await supabase
    .from('hair_scans')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return scans ?? [];
}

/**
 * Evaluates scan critical condition rules and handles delivery flag tracking
 */
async function checkAndSendScanAlert(scanRecord, userEmail, userName) {
  const { id, hair_score, hair_type, scalp_condition, primary_concern, routine_action, report_sent } = scanRecord;

  console.log(`[HairScanAlert] Processing Report ID ${id}: Score ${hair_score}/100 | sent=${report_sent} | email=${userEmail}`);

  // Safeguard: Do not fire duplicate tracking emails for an identical historical analysis row
  if (report_sent) {
    console.log(`[HairScanAlert] Analysis report has already been safely delivered.`);
    return;
  }

  console.log(`[HairScanAlert] Dispatching structural analysis breakdown via Resend.`);
  
  const emailPayload = {
    hairScore: Number(hair_score),
    hairType: hair_type,
    scalpCondition: scalp_condition,
    primaryConcern: primary_concern,
    routineAction: routine_action
  };

  const delivery = await sendHairScanReportEmail(userEmail, userName, emailPayload);
console.log("[DEBUG DELIVERY RESULTS]:", delivery); 
  if (delivery.success) {
    const { error } = await supabase
      .from('hair_scans')
      .update({ report_sent: true })
      .eq('id', id);

    if (!error) scanRecord.report_sent = true;
    console.log(`[HairScanAlert] Delivery documented successfully in profile context.`);
  } else {
    console.error(`[HairScanAlert] Delivery failed: ${delivery.message}`);
  }
}

/**
 * Registers an AI Hair Scan result row into the profile database
 */
export async function createHairScan(input) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .single();

  // Explicit schema matching for your 'hair_scans' database structure
  const scanPayload = {
    user_id: user.id,
    image_url: input.imageUrl,
    hair_score: Number(input.hairScore),
    hair_type: input.hairType,
    scalp_condition: input.scalpCondition,
    primary_concern: input.primaryConcern,
    routine_action: input.routineAction,
    report_sent: false
  };

  const { data, error } = await supabase
    .from('hair_scans')
    .insert(scanPayload)
    .select()
    .single();

  if (error) throw error;

  // Process dispatch verification instantly following analysis persistence
  await checkAndSendScanAlert(data, user.email, profile?.full_name);

  return data;
}

/**
 * Removes a historical hair analysis record row completely
 */
export async function deleteHairScan(id) {
  const { error } = await supabase
    .from('hair_scans')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
